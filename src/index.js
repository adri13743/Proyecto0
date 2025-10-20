import app from "./app.js"
import {PORT} from "./config.js";
import routerUser from "./routes/users.routes.js";
import routerAuth from "./routes/auth.routes.js";
app.use(routerUser);
app.use(routerAuth);
app.listen(PORT);
console.log("Server on port", PORT);