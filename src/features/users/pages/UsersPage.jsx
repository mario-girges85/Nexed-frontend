import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import {
  ChevronUpDownIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import {
  Avatar,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Chip,
  Input,
  Typography,
} from "@material-tailwind/react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { getAllUsers } from "../../auth/api/authApi.js";
import { getAuthState, subscribeToAccessToken } from "../../auth/authToken.js";

const SORTABLE_COLUMNS = [
  { label: "Member", field: "name" },
  { label: "Role", field: "role" },
  { label: "Phone", field: "phonenumber" },
  { label: "ID", field: "id" },
];

function UsersPage() {
  const location = useLocation();
  const authState = useSyncExternalStore(
    subscribeToAccessToken,
    getAuthState,
    getAuthState,
  );
  const [searchParams, setSearchParams] = useSearchParams();
  const parsedPage = Number(searchParams.get("page"));
  const page = Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;
  const requestedSortBy = searchParams.get("sortBy") || "id";
  const sortBy = SORTABLE_COLUMNS.some(({ field }) => field === requestedSortBy) ? requestedSortBy : "id";
  const requestedSortOrder = searchParams.get("sortOrder");
  const sortOrder = requestedSortOrder === "desc" ? "desc" : "asc";
  const updateListParams = (updates) => {
    setSearchParams((current) => {
      const next = new URLSearchParams(current);
      Object.entries(updates).forEach(([key, value]) => {
        if (value == null) next.delete(key);
        else next.set(key, String(value));
      });
      return next;
    });
  };
  const [search, setSearch] = useState("");
  const [userRequest, setUserRequest] = useState(null);

  const requestKey = `${authState.accessToken}:${page}:${sortBy}:${sortOrder}`;

  useEffect(() => {
    if (!authState.isReady || !authState.accessToken) return undefined;

    const currentKey = requestKey;
    let isActive = true;

    getAllUsers({ page, limit: 10, sortBy, sortOrder })
      .then((result) => {
        if (isActive) setUserRequest({ key: currentKey, ...result });
      })
      .catch((error) => {
        if (isActive) setUserRequest({ key: currentKey, error: error.message });
      });

    return () => {
      isActive = false;
    };
  }, [authState.accessToken, authState.isReady, page, sortBy, sortOrder, requestKey]);

  const hasToken = Boolean(authState.accessToken);
  const isCurrentRequest = userRequest?.key === requestKey;
  const isLoading = !authState.isReady || (hasToken && !isCurrentRequest);
  const users = isCurrentRequest ? userRequest.users || [] : [];
  const pagination = isCurrentRequest ? userRequest.pagination : null;
  const error = isCurrentRequest ? userRequest.error : "";
  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return users;
    return users.filter((user) =>
      [user.name, user.email, user.phonenumber, user.role, String(user.id)]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(query)),
    );
  }, [users, search]);

  const toggleSort = (field) => {
    if (field === sortBy) updateListParams({ sortOrder: sortOrder === "asc" ? "desc" : "asc", page: 1 });
    else updateListParams({ sortBy: field, sortOrder: "asc", page: 1 });
  };

  return (
    <main className="min-h-[calc(100vh-5rem)] bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-6xl">
        {location.state?.notice && (
          <div role="status" className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
            {location.state.notice}
          </div>
        )}
        {isLoading ? (
          <div role="status" className="rounded-2xl bg-white p-6 text-slate-600 shadow-sm">Loading users…</div>
        ) : !hasToken ? (
          <div className="rounded-2xl bg-white p-6 text-slate-600 shadow-sm">
            <p>Log in with an administrator account to view users.</p>
            <Link to="/login" className="mt-4 inline-block font-medium text-blue-600 hover:text-blue-700">Go to log in</Link>
          </div>
        ) : error ? (
          <div role="alert" className="rounded-2xl bg-white p-6 text-red-600 shadow-sm">{error}</div>
        ) : (
          <Card className="h-full w-full">
            <CardHeader floated={false} shadow={false} className="rounded-none p-4 sm:p-6">
              <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <Typography variant="h5" color="blue-gray">Users list</Typography>
                  <Typography color="gray" className="mt-1 font-normal">See information about registered users</Typography>
                </div>
                <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
                  <Link to="/users/bulk-upload"><Button variant="outlined" size="sm" className="w-full">Bulk upload</Button></Link>
                  <Link to="/users/create"><Button size="sm" className="w-full">Add user</Button></Link>
                </div>
              </div>
              <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
                <Typography color="gray" className="text-sm font-normal">
                  {pagination?.totalUsers ?? 0} {pagination?.totalUsers === 1 ? "user" : "users"}
                </Typography>
                <div className="w-full md:w-72">
                  <Input label="Search this page" value={search} onChange={(event) => setSearch(event.target.value)} icon={<MagnifyingGlassIcon className="h-5 w-5" />} />
                </div>
              </div>
            </CardHeader>
            <CardBody className="overflow-x-auto px-0">
              <table className="mt-4 w-full min-w-[680px] table-auto text-left">
                <thead>
                  <tr>
                    {SORTABLE_COLUMNS.map(({ label, field }) => (
                      <th key={field} className="border-y border-blue-gray-100 bg-blue-gray-50/50 p-4 transition-colors hover:bg-blue-gray-50">
                        <button type="button" onClick={() => toggleSort(field)} className="flex w-full items-center justify-between gap-2 text-left">
                          <Typography variant="small" color="blue-gray" className="font-normal leading-none opacity-70">{label}</Typography>
                          <ChevronUpDownIcon className={`h-4 w-4 ${sortBy === field ? "text-blue-gray-900" : "text-blue-gray-400"}`} />
                        </button>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user, index) => {
                    const cellClass = index === filteredUsers.length - 1 ? "p-4" : "border-b border-blue-gray-50 p-4";
                    return (
                      <tr key={user.id}>
                        <td className={cellClass}>
                          <div className="flex items-center gap-3">
                            {user.profil_image ? <Avatar src={user.profil_image} alt={user.name || "User"} size="sm" /> : <div aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-blue-50 text-sm font-semibold text-blue-700">{(user.name || "U").slice(0, 1).toUpperCase()}</div>}
                            <div className="flex min-w-0 flex-col">
                              <Typography variant="small" color="blue-gray" className="font-normal">{user.name || "—"}</Typography>
                              <Typography variant="small" color="blue-gray" className="truncate font-normal opacity-70">{user.email || "—"}</Typography>
                            </div>
                          </div>
                        </td>
                        <td className={cellClass}><Chip variant="ghost" size="sm" value={user.role || "Unknown"} color={user.role === "admin" ? "blue" : "blue-gray"} className="w-max capitalize" /></td>
                        <td className={cellClass}><Typography variant="small" color="blue-gray" className="font-normal">{user.phonenumber || "—"}</Typography></td>
                        <td className={cellClass}><Typography variant="small" color="blue-gray" className="font-normal">#{user.id}</Typography></td>
                      </tr>
                    );
                  })}
                  {filteredUsers.length === 0 && <tr><td colSpan={4} className="p-8 text-center text-sm text-blue-gray-500">{users.length ? "No users match your search." : "No users found."}</td></tr>}
                </tbody>
              </table>
            </CardBody>
            <CardFooter className="flex flex-col gap-3 border-t border-blue-gray-50 p-4 sm:flex-row sm:items-center sm:justify-between">
              <Typography variant="small" color="blue-gray" className="font-normal">Page {pagination?.page ?? page} of {pagination?.totalPages ?? 1}</Typography>
              <div className="flex gap-2">
                <Button variant="outlined" size="sm" disabled={page <= 1} onClick={() => updateListParams({ page: page - 1 })}>Previous</Button>
                <Button variant="outlined" size="sm" disabled={page >= (pagination?.totalPages ?? 1)} onClick={() => updateListParams({ page: page + 1 })}>Next</Button>
              </div>
            </CardFooter>
          </Card>
        )}
      </section>

    </main>
  );
}

export default UsersPage;
