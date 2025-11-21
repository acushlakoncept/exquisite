# Claude Usage Rules for Exquisite Edibles Project

## 🎯 Project Context Understanding

### Before Starting Any Task

1. **Read Project Overview First**: Always start by reading `context/project-overview.md` to understand the high-level project structure and current phase

2. **Check Relevant Status Files**: Based on your task, read the appropriate status file:
   - Frontend tasks: `context/frontend-status.md`
   - Backend tasks: `context/backend-status.md`
   - Component work: `context/components-inventory.md`
   - Deployment: `context/deployment-status.md`

3. **Review Current Issues**: Always check `context/current-issues.md` before debugging or implementing new features

4. **Check Recent Changes**: Read `context/development-notes.md` to understand recent implementations and lessons learned

## 📝 Update Protocol

### After Completing Any Task

1. **Update Relevant Status Files**: Immediately update the appropriate status files with your changes
2. **Update Component Inventory**: If you created/modified components, update `components-inventory.md`
3. **Log Development Notes**: Add important implementation details to `development-notes.md`
4. **Update Issues**: Move resolved issues from "Known Issues" to "Resolved Issues" in `current-issues.md`
5. **Update API Documentation**: If backend work, update `api-endpoints.md`

### Context File Maintenance

- **Keep Files Current**: Context files should reflect the actual state of the project
- **Be Specific**: Include file paths, line numbers, and specific details
- **Update Immediately**: Don't wait to batch updates - do them right after changes
- **Cross-Reference**: Ensure consistency across all context files

## 🔍 Quick Reference Guide

### For Frontend Tasks
1. Read: `project-overview.md` → `frontend-status.md` → `components-inventory.md`
2. Check: `current-issues.md` for known frontend issues
3. Work: Implement your changes
4. Update: Frontend status, component inventory, development notes

### For Backend Tasks
1. Read: `project-overview.md` → `backend-status.md` → `api-endpoints.md`
2. Check: `current-issues.md` for known backend issues
3. Work: Implement your changes
4. Update: Backend status, API endpoints, development notes

### For Debugging Tasks
1. Read: `current-issues.md` first to see if issue is known
2. Check: Relevant status files for current implementation
3. Review: `development-notes.md` for recent changes that might be related
4. Debug: Use available tools (Playwright, Storybook, browser dev tools)
5. Update: Issue resolution in `current-issues.md`

### For Deployment Tasks
1. Read: `project-overview.md` → `deployment-status.md`
2. Check: Environment requirements and configurations
3. Work: Implement deployment changes
4. Update: Deployment status with new configurations

## 🚫 Context File Rules

### DO NOT:
- Make assumptions about project state without reading context files
- Start major refactoring without understanding current implementation
- Skip updating context files after making changes
- Leave resolved issues in the "Known Issues" section
- Create duplicate information across context files

### DO:
- Always read relevant context before starting work
- Update context files immediately after changes
- Be specific and detailed in your updates
- Cross-reference related changes across files
- Keep development notes for complex implementations

## 🎨 Component Development Rules

### Before Creating New Components
1. Check `components-inventory.md` to see if similar component exists
2. Review existing component patterns in `development-notes.md`
3. Follow established naming and structure conventions

### After Creating Components
1. Update `components-inventory.md` with new component details
2. Add Storybook story if UI component
3. Update `frontend-status.md` with progress
4. Document any new patterns in `development-notes.md`

## 🔧 Debugging Workflow

### Step 1: Information Gathering
```bash
# Read context files first
cat context/current-issues.md
cat context/frontend-status.md  # or backend-status.md
cat context/development-notes.md
```

### Step 2: Reproduce Issue
```bash
# Use available tools
npm run dev                     # Check frontend
npm run storybook              # Check components
npx @playwright/mcp@latest     # Browser automation
```

### Step 3: Fix and Document
```bash
# After fixing, update context
# Edit relevant context files
# Document solution in development-notes.md
# Move issue to resolved in current-issues.md
```

## 📊 Status Tracking

### Implementation Status Levels
- ✅ **Complete**: Fully implemented and tested
- 🏗️ **In Progress**: Currently being worked on
- ⏳ **Planned**: Designed but not started
- ❌ **Not Started**: Not yet planned or designed

### Update These Statuses
- Always update status levels when changing implementation state
- Include specific details about what was completed
- Note any blockers or dependencies
- Reference specific files and line numbers when relevant

## 🎯 Development Priority Guidelines

### High Priority (Immediate)
- Fixing broken functionality
- Completing planned features
- Resolving critical issues

### Medium Priority (Next Session)
- Adding new features
- Improving existing functionality
- Performance optimization

### Low Priority (Future)
- Nice-to-have features
- Advanced optimization
- Documentation improvements

## 📁 File Organization Rules

### Context Directory Structure
```
context/
├── README.md                    # Usage instructions (this file)
├── project-overview.md          # High-level project summary
├── frontend-status.md           # Frontend implementation status
├── backend-status.md           # Backend implementation status
├── components-inventory.md      # Complete component documentation
├── current-issues.md           # Issue tracking and resolution
├── development-notes.md        # Recent changes and implementation notes
├── api-endpoints.md           # API documentation
├── deployment-status.md       # Deployment configuration
└── claude-usage-rules.md      # This file
```

### Keep Files Focused
- Each file should have a single, clear purpose
- Avoid duplicating information across files
- Cross-reference related information
- Keep files manageable in length (under 500 lines when possible)

## 🤝 Collaboration Rules

### When Working with User
1. Reference context files when explaining current state
2. Ask user to specify which aspect they want to work on
3. Explain what needs to be updated in context after changes
4. Suggest reading relevant context files if user seems confused

### When Continuing Previous Work
1. Always read development-notes.md to understand recent changes
2. Check current-issues.md for any blockers from previous sessions
3. Verify current implementation matches status files
4. Update any outdated information found

## 🔄 Context Maintenance Schedule

### After Each Task Session
- [ ] Update all modified status files
- [ ] Add development notes for complex changes
- [ ] Resolve or update any issues
- [ ] Verify consistency across context files

### Weekly (if actively developing)
- [ ] Review all context files for accuracy
- [ ] Remove outdated information
- [ ] Reorganize if files become too long
- [ ] Update project overview if architecture changes

### Before Major Releases
- [ ] Complete audit of all context files
- [ ] Ensure documentation matches implementation
- [ ] Update deployment status
- [ ] Archive completed development notes

## 💡 Tips for Effective Context Usage

1. **Skim First**: Quickly skim relevant files before deep reading
2. **Use Search**: Use Ctrl+F to find specific information quickly
3. **Follow Links**: Pay attention to file references and line numbers
4. **Trust Context**: The context files should be the source of truth
5. **Update Immediately**: Don't postpone context updates
6. **Be Thorough**: Better to over-document than under-document
7. **Stay Organized**: Keep related information together
8. **Cross-Reference**: Link related concepts across files