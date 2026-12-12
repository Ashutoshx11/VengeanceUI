#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { PACKAGE_VERSION } from "./index-data.js";
import { registerTools } from "./tools.js";

const server = new McpServer({
  name: "vengeanceui-mcp",
  version: PACKAGE_VERSION,
});

registerTools(server);

const transport = new StdioServerTransport();
await server.connect(transport);
