---
title: "Notes from building a floor plan editor"
date: "2026-06-20"
excerpt: "Things I didn't expect while building Resvo."
---

Going in, I thought the hard part of Resvo would be the real-time sync, keeping table availability correct across every device on the floor. That was hard. It just wasn't the thing that surprised me.

What surprised me was how much the staff override the system. The hostess knows table 12 wobbles and won't seat anyone there. Waiters move parties around without telling anyone. If the software argues with the staff, the staff wins, every time.

A few things we changed because of that:

The editor now draws the room as it actually is, weird corner included. When the screen matches the room, new staff barely need training on it.

Almost every action got an undo. Reservations move, parties shrink, someone shows up with three extra people. We spent a while writing clever validation before accepting that a fast undo covers more cases than any of it.

Most of the job turned out to be figuring out where the software should stay out of the way.
