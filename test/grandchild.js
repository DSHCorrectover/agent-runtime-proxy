#!/usr/bin/env node
"use strict";
// Test helper: a long-lived grandchild that writes a heartbeat (pid + time)
// to $MOCK_GRANDCHILD_FILE every 50ms. Stands for the process that keeps
// running after a task is "stopped" when only the direct child is killed.
const fs = require("fs");
const f = process.env.MOCK_GRANDCHILD_FILE;
if (f) {
  const tick = () => { try { fs.writeFileSync(f, process.pid + " " + Date.now() + "\n"); } catch { /* ignore */ } };
  tick();
  setInterval(tick, 50);
}
