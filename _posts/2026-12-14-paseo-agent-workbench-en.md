---
layout: post
title: "I Got Tired of Opening Agents One by One, So I Built a Workbench for Paseo"
date: 2026-12-14
categories: [Blog]
tags: [Paseo, AI, Agent, Software Design]
lang: "en"
translation_url: "/blog/2026/paseo-agent-workbench/"
description: "Every day I have several Agents running. Some are writing code, some are researching, and with others I open a conversation and talk until I realize: this is something I can let it keep working on."
cover: "/assets/images/posts/2026/12/paseo-agent-workbench/paseo-bilingual-board-zh.png"
thumbnail: "/assets/images/posts/2026/12/paseo-agent-workbench/paseo-bilingual-board-zh.png"
x: false
linkedin: false
---

Every day I have several Agents running. Some are writing code, some are researching, and with others I open a conversation and talk until I realize: this is something I can let it keep working on. When I come back after taking care of other things, I want to know: which ones are still running? Is anyone waiting for me to reply? And when one says it's finished, where can I see the result now?

I use Paseo because it lets me see Agents running on different computers in one place. Better Paseo also helps me bring several conversations together, but I still have to switch out of it to start a new task. Sometimes, after looking at one conversation and opening the next, I have to stop and think about where we left off. Doing that once a day is no big deal, but going back and forth every day gets annoying. Since AI can help me write code now, I thought, why not make something I'd actually like to use?

At first, all I wanted was to create tasks on a board. Say I have something to investigate today: I can write down what needs doing, choose a computer and project directory, and have an Agent start directly. If I don't want to run it yet, I can leave it there as a reminder.

![Creating a task in the Paseo workbench](/assets/images/posts/2026/12/paseo-agent-workbench/paseo-bilingual-new-task-en.png)

*This is the new task screen. Scheduled start is selected in the screenshot, so the task and workspace can be set up in advance.*

Some work can be specified today, but the data won't be available until tomorrow morning. So I create the task, set a time, and have it start once at that time. There's another kind of work that's already running, such as data collection, where I just want to ask once an hour: how much more has it collected, and have there been any errors? For that, I turn on repeated checks. It returns to the original conversation to ask for progress; it doesn't start a new Agent and run the collection again. Once the task finishes or I cancel it, it stops asking. The workbench has to stay open: if it's closed, neither kind of scheduled action runs in the background.

After building a board that could create tasks, I realized that a lot of my work doesn't start with “create a new task” at all. Maybe I just open an Agent and ask why a feature was designed a certain way. As we talk, I think of an approach worth trying, so I let it carry on. I can't be expected to go back to the board and write out everything we just discussed all over again. So I connected the original conversation too. If it asks me something else, I can open it from the card and reply, with everything we discussed still there.

Once conversations were on the board too, I wondered: could I just look at this board whenever I come back each day? I don't have to open the ones that are still running one by one, and I can reply to the ones that have questions. When an Agent says it's finished, it goes into “Awaiting My Review” first. Sometimes it says it's fixed something, but I still need to open the interface and try it myself to see whether the result is what I wanted. That way I don't have to remember who said “take a look when you get a chance” yesterday.

![The Chinese Paseo workbench board showing separate columns for work in progress and work awaiting review](/assets/images/posts/2026/12/paseo-agent-workbench/paseo-bilingual-board-zh.png)

*When I come back, one glance tells me what's still running and which tasks are waiting for me.*

Some jobs also depend on what comes before them. For example, one Agent can research something first, then the next can take the result and organize it, without my having to wait for the first step to finish and come back to start another task. But if what it produces is a plan for the next step to follow, I want it to stop there so I can review it before it continues. I can set in advance which steps can keep running and which need to wait for me.

With this thing, I only learn what to change in the next version by using the current one. At first I just wanted to switch out fewer times to create tasks. Once I actually started using it, I realized what I most wanted to eliminate was the daily work of opening conversations one by one and finding their progress. If you'd asked me at the start to sit down and design a complete Agent workbench, I'm not sure I would have made it this way.

The source code and installation instructions are on [GitHub: Paseo Agent Workbench](https://github.com/stefanieZhao77/paseo-agent-workbench/blob/main/README.md). Individuals can use and modify it under a non-commercial license. For example, I care about which things are waiting for my review; you might only want to know which Agents are stuck. In that case, bring the thing you most want to see to the front first.

These days I think that, with AI, everyone who works in tech should try making a tool that fits them. In the past, if something was awkward to use, I might just make a mental note: that's two extra clicks here. Now, if I have to make those two clicks every day, I first wonder whether the tool can be changed to work a little more smoothly for me. I think tools should adapt to people in the AI era.
