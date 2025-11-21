# Exquisite Edibles Project Context

This directory contains comprehensive documentation of the project's current state, allowing Claude to quickly understand the project status without re-reading the entire codebase.

## File Structure

- `project-overview.md` - High-level project summary and architecture
- `frontend-status.md` - Current state of the frontend implementation
- `backend-status.md` - Current state of the backend implementation
- `components-inventory.md` - Complete list of implemented components
- `current-issues.md` - Known issues and their resolution status
- `development-notes.md` - Recent changes and important implementation details
- `api-endpoints.md` - Available API endpoints and their status
- `deployment-status.md` - Deployment configuration and status

## Usage Instructions for Claude

1. **Start here**: Read `project-overview.md` for high-level context
2. **Check status**: Review relevant status files based on the task
3. **Update after changes**: Always update the relevant context files after making changes
4. **Reference issues**: Check `current-issues.md` for known problems before debugging

## Update Protocol

When making changes to the project:
1. Complete your implementation
2. Update the relevant context files
3. Add any new issues to `current-issues.md`
4. Update component inventory if new components were created