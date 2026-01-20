import { spawn } from "child_process";

// Replit workflow expects port 5000 by default. 
// We start Django on this port to ensure the "Run" button works seamlessly.
const port = 5000; 

console.log(`Starting Django on port ${port}...`);

const django = spawn("python", ["manage.py", "runserver", `0.0.0.0:${port}`], {
  stdio: "inherit",
});

django.on("close", (code) => {
  console.log(`Django process exited with code ${code}`);
  process.exit(code || 0);
});
