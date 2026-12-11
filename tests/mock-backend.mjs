import http from "node:http";
let access = "access-1",
  refresh = "refresh-1",
  role = "admin",
  rotations = 0,
  expired = false,
  failRefresh = false;
let records;
function reset() {
  access = "access-1";
  refresh = "refresh-1";
  role = "admin";
  rotations = 0;
  expired = false;
  failRefresh = false;
  records = {
    categories: [
      {
        _id: "aaaaaaaaaaaaaaaaaaaaaaaa",
        name: "electronics",
        description: "Devices",
        status: "active",
      },
    ],
    products: [
      {
        _id: "bbbbbbbbbbbbbbbbbbbbbbbb",
        name: "Desk lamp",
        sku: "LAMP-01",
        brand: "Studio",
        costPrice: 100,
        sellingPrice: 150,
        unit: "pcs",
        description: "Warm light",
        status: "active",
      },
    ],
  };
}
reset();
http
  .createServer(async (req, res) => {
    const url = new URL(req.url, "http://localhost");
    let raw = "";
    for await (const chunk of req) raw += chunk;
    const body = raw ? JSON.parse(raw) : {};
    const reply = (status, value) => {
      res.writeHead(status, { "Content-Type": "application/json" });
      res.end(JSON.stringify(value));
    };
    if (url.pathname === "/health") return reply(200, { ok: true });
    if (url.pathname === "/control/reset") {
      reset();
      return reply(200, {});
    }
    if (url.pathname === "/control/expire") {
      expired = true;
      failRefresh = Boolean(body.fail);
      return reply(200, {});
    }
    if (url.pathname === "/control/stats") return reply(200, { rotations });
    const path = url.pathname.replace(/^\/api\//, "");
    const profile = {
      id: "cccccccccccccccccccccccc",
      name: "Alex Admin",
      email: "admin@example.com",
      role,
    };
    if (path === "auth/login") {
      if (body.password !== "password123")
        return reply(401, { message: "Invalid credentials" });
      role = body.email === "user@example.com" ? "user" : "admin";
      return reply(200, {
        data: { accessToken: access, refreshToken: refresh },
      });
    }
    if (path === "auth/refresh-token") {
      rotations++;
      if (failRefresh || body.refreshToken !== refresh)
        return reply(401, { message: "Refresh expired" });
      access = `access-${rotations + 1}`;
      refresh = `refresh-${rotations + 1}`;
      expired = false;
      return reply(200, { accessToken: access, refreshToken: refresh });
    }
    if (req.headers.authorization !== `Bearer ${access}`)
      return reply(401, { message: "Expired access token" });
    if (path === "auth/profile")
      return reply(200, { data: { ...profile, role } });
    if (path === "auth/logout") {
      access = "revoked";
      refresh = "revoked";
      return reply(200, { message: "Logged out" });
    }
    if (role !== "admin") return reply(403, { message: "Access denied" });
    if (expired) return reply(401, { message: "Expired access token" });
    const [module, id] = path.split("/");
    if (!records[module]) return reply(404, { message: "Not found" });
    if (req.method === "GET" && !id) {
      const search = (url.searchParams.get("search") ?? "").toLowerCase();
      const status = url.searchParams.get("status");
      const page = Number(url.searchParams.get("page") ?? 1);
      const limit = Number(url.searchParams.get("limit") ?? 10);
      const filtered = records[module].filter(
        (row) =>
          [row.name, row.sku, row.brand].some((value) =>
            value?.toLowerCase().includes(search),
          ) &&
          (!status || row.status === status),
      );
      return reply(200, {
        data: filtered.slice((page - 1) * limit, page * limit),
        page,
        limit,
        totalData: filtered.length,
        totalPages: Math.ceil(filtered.length / limit),
      });
    }
    if (req.method === "POST" && !id) {
      const row = {
        ...body,
        _id: String(records[module].length + 1).padStart(24, "0"),
        status: "active",
      };
      records[module].push(row);
      return reply(201, { data: row });
    }
    if (req.method === "DELETE" && id === "bulk") {
      records[module] = records[module].filter(
        (row) => !body.ids.includes(row._id),
      );
      return reply(200, { message: "Deleted" });
    }
    const index = records[module].findIndex((row) => row._id === id);
    if (index < 0) return reply(404, { message: "Record not found" });
    if (req.method === "GET")
      return reply(200, { data: records[module][index] });
    if (req.method === "PATCH") {
      Object.assign(records[module][index], body);
      return reply(200, { data: records[module][index] });
    }
    if (req.method === "DELETE") {
      records[module].splice(index, 1);
      return reply(200, { message: "Deleted" });
    }
    return reply(405, { message: "Method not allowed" });
  })
  .listen(4400, "127.0.0.1");
