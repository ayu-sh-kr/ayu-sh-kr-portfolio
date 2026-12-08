# InvokeAI 7 puts image generation and editing in one workbench

The image you sent for review is easy to find. The edit that produced it, the prompt you settled on and the reference you used can be harder to put back together. InvokeAI 7, released December 6, gives that work a home in a saved project and puts generation and editing side by side.

## A project remembers where you left off

InvokeAI is a tool for generating and editing images and video using models you install or connect to. In version 7, Generate, Canvas, Gallery and Workflows are movable panels in one **workbench**. You can keep the source image and new variations visible while editing, then move to another project while a generation runs. Its output still goes to the project or board selected when the run began.

A project saves the canvas, generation settings, open workflows and its own boards. Changes reach the browser first and sync to the server; if the connection drops, InvokeAI retries the save. Opening a project still requires the server. That matters if the browser reports an unsynced edit and you want to export the project before leaving.

## What goes into an `.invk` file

The [project export](https://invoke.ai/users-guide/projects/introduction/#exporting-and-importing) packages the project with images and videos from its boards and referenced media, such as the image used to guide a generation. Importing it on another compatible InvokeAI installation creates a new project rather than replacing an existing one.

The export is meant to carry the work, not the installation. Models are managed separately, so someone who receives the file can open the project but needs the relevant models to rerun its workflow. Font files are optional, and the documentation lists an archive limit of **2 GB and 20,000 files**. An export can still succeed when source media is missing; check its report before treating it as a complete handoff.

## Try the new workbench without upgrading your v6 database

Pointing v7 at an existing v6 installation directory upgrades its database, and v6 can no longer open the migrated file. InvokeAI creates a pre-migration backup, but restoring it brings back the old database state, without the work recorded in v7. Version 7 also requires Python 3.12 and turns sign-in on by default.

If you’re evaluating the release, keep v6 intact and give v7 a **new, empty installation directory**. Recreate one small project, export it, then import a copy and verify the canvas, references and model requirements. That will tell you whether you can hand off more than the finished image.

## Sources

- [InvokeAI 7.0 release and upgrade precautions](https://github.com/invoke-ai/InvokeAI/releases/tag/v7.0.0)
- [InvokeAI project guide: autosave, export and import](https://invoke.ai/users-guide/projects/introduction/)
- [InvokeAI workbench guide](https://invoke.ai/users-guide/workbench/introduction/)
