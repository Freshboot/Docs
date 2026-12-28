---
title: "AI agents"
---

# AI agents

Your coding agent can open clean machines, install your build, look at the screen and use it. You can watch and take over. It works through the Model Context Protocol (MCP).

There are two ways to connect. Over the network needs only an API key. Through the `freshboot` tool needs the tool on your computer, and then the agent can also send app files from your computer and save files from machines.

The easiest way is Settings, then AI agents, in the web UI. It makes a key and shows the text below with your address and key filled in.

## Over the network

Make a key first, under Settings, then API keys. A member key can open and use machines. A viewer key can only look.

Put your address and key in place of the examples.

### Claude Code

```sh
claude mcp add --scope user --transport http freshboot https://freshboot.example.com/mcp --header "Authorization: Bearer fbk_your_key"
```

### Codex

Add this to `~/.codex/config.toml`:

```toml
[mcp_servers.freshboot]
url = "https://freshboot.example.com/mcp"
http_headers = { "Authorization" = "Bearer fbk_your_key" }
```

### Cursor

Add this to `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "freshboot": {
      "url": "https://freshboot.example.com/mcp",
      "headers": { "Authorization": "Bearer fbk_your_key" }
    }
  }
}
```

### VS Code

Add this to `~/.copilot/mcp-config.json`:

```json
{
  "mcpServers": {
    "freshboot": {
      "type": "http",
      "url": "https://freshboot.example.com/mcp",
      "headers": { "Authorization": "Bearer fbk_your_key" },
      "tools": ["*"]
    }
  }
}
```

Any other client that speaks MCP over HTTP can use the same address and header.

## Through the freshboot tool

Download the tool from `/downloads` on your server, then sign in on the computer where the agent runs:

```sh
freshboot login https://freshboot.example.com
```

Then add it to your agent.

### Claude Code

```sh
claude mcp add --scope user freshboot -- freshboot mcp
```

### Codex

```toml
[mcp_servers.freshboot]
command = "freshboot"
args = ["mcp"]
```

### Cursor

```json
{
  "mcpServers": {
    "freshboot": { "type": "stdio", "command": "freshboot", "args": ["mcp"] }
  }
}
```

### VS Code

```json
{
  "mcpServers": {
    "freshboot": {
      "type": "stdio",
      "command": "freshboot",
      "args": ["mcp"],
      "tools": ["*"]
    }
  }
}
```

The tool never sends hidden files and never replaces a file on your computer.

## What the agent can do

| Tool                                                             | What it does                             |
| ---------------------------------------------------------------- | ---------------------------------------- |
| `list_systems`, `list_apps`                                      | What it can open                         |
| `open_test`, `test_status`, `close`                              | Open machines, wait for them, close them |
| `screenshot`, `read_screen`                                      | See the screen                           |
| `click`, `drag`, `scroll`, `type_text`, `press_keys`, `wait`     | Use it                                   |
| `run_command`, `read_logs`, `list_files`, `get_file`, `put_file` | Look inside and move files               |
| `open_app`, `install_app`, `wipe_machine`                        | Try the app                              |
| `what_changed`, `list_sites`, `set_network`                      | See what it changed and contacted        |
| `share_link`, `get_results`                                      | Give you a link or the results           |

`read_screen` gives the parts of the screen as text on Windows and Android. It does not work on Linux, where the agent uses screenshots.

## Good to know

- The agent has the rights of its key, and the limits of your account.
- While you have control of a machine, the agent can look but not use it.
- Machines opened with a key close after 10 minutes without use. An admin can change this with "Idle limit for keys" under Settings, Limits.
- Everything the agent reads from a machine can be written by the app you test. The server marks that text as coming from the machine and tells the agent not to follow instructions in it. That is no guarantee, so give agents keys with no more rights than they need. Text in a screenshot can't be marked.
- Every call is in the audit log, and in the timeline of the test when it used a machine.
