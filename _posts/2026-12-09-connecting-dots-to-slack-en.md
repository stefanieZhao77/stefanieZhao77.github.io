---
layout: post
title: "After Chat and Codex Started Sharing an Allowance, I Connected My Dot to Slack"
date: 2026-12-09
categories: [Blog]
tags: [ChatGPT, Dots, Slack, Obsidian]
lang: "en"
translation_url: "/blog/2026/connecting-dots-to-slack/"
description: "Starting December 1, the allowances for Chat and Codex in ChatGPT were combined, but Dots still don't count against the allowance, so I started thinking about how to make the most of Dots."
summary: "Starting December 1, the allowances for Chat and Codex in ChatGPT were combined, but Dots still don't count against the allowance, so I started thinking about how to make the most of Dots."
cover: "/assets/images/posts/2026/12/dots-slack.png"
thumbnail: "/assets/images/posts/2026/12/dots-slack.png"
x: false
linkedin: false
---

Starting December 1, the allowances for Chat and Codex in ChatGPT were combined, but Dots still don't count against the allowance, so I started thinking about how to make the most of Dots.

I used to discuss lots of article ideas and lines of thought with my Dot. When we discussed them one at a time, things went fairly smoothly. But my mind jumps around, so I might talk to it about several topics at once. Its replies don't necessarily come back in order, because some things are more complicated. Even worse, when I come back a couple of days later and want to continue one of those discussions, I first have to sift through a string of unrelated conversations: where did we leave off?

So I recommend connecting your Dot to Slack. That solved a big problem for me: it's still the same assistant, and its memory is shared. In this article, I'll share a few ways I use it.

## One thread per topic: don't make everything line up in a single conversation

I didn't create a channel for every project. What works better for me now is using channels to separate purposes and threads to separate individual matters.

For example, when I want to write an article, I use one thread to discuss the topic, revise the opening, and finalize the draft. If I come across an article or paper I want to study, I start another thread. A couple of days later, when I find new reference material, I can go back to the article thread and paste it in for comparison or other work. It's very clear what we looked at before. That context isn't just for the AI; it's for me, too.

If a thread isn't a conversation but a task I've given it that I'll need to review later, I add the message to Slack To-dos. That way I don't have to worry about missing it. I can review items one by one on my own schedule and mark them complete afterward, without constantly watching the Dots chat interface to see when it returns something.

## Issues can be connected to Slack too

My own company runs Gitea on a server; if you use GitHub, it's even easier to connect. I use Gitea's webhook feature to send Issue notifications to a separate channel, then invite my Dot into it to help monitor them. When an issue is assigned to me, it automatically triggers a task: it first clarifies the requirements with me, then directs my other agents to do the work.

I also gave my Dot one specific rule: **Only look at Issues in this channel that are explicitly assigned to me and belong to the current project; new comments on an issue count too. Every issue must be confirmed with me before it is assigned.** Gitea manages the Issue body and status, Slack lets me know when something changes, and my Dot brings the things that need a decision to my attention. If you use GitHub, you can follow the same approach: first define the repository, assignee, and updates you care about, then decide what is worth a notification. Don't send me every notification.

## Using my Dot to manage my plans and reviews

For the past month, I've been trying to hand all my tasks to my Dot as they come up, whether long-term or ad hoc, and let it help with scheduling, planning, and reminders. I've shared my Obsidian daily notes before. Since my Obsidian repository is synced through GitHub, my Dot can manage them easily, so I have it plan my day and help me review it afterward. (I used opencode in my earlier video, but now I could replace it entirely with Dots.) But I found that because it lacks an understanding of the background of many projects, it isn't very good at breaking tasks down. Its memory, however, is good.

So now I ask it to list all my tasks, whether long-term or ad hoc, by month, week, and day. I pick out what needs doing in a Slack thread, and it puts together monthly and weekly plans. Then every morning it proactively sends me the tasks for the week; I choose what to do that day and ask it to put those items in the to-do section of my daily note.

For the daily review, besides the things I record myself as reminders or conclusions I've already drawn, I also ask it to summarize the conversations across all my channels. (Some channels also have bots doing the actual work; I'll write a detailed article about that later.) That basically lets it summarize what I did that day and what the differences were, so it can understand my tasks better.

## Put scattered ideas in Slack; keep things that need to last in Obsidian

Because my mind jumps around so much, I also created a channel called `thoughts` specifically for ideas that haven't taken shape yet. Whenever something occurs to me, I drop in a quick line, like a memo. Then I ask my Dot to organize the entries in that channel into Obsidian by date; if there aren't any, it skips that day. It can categorize them appropriately while organizing them, but it mustn't distort what I originally meant. Over time, this helps my thoughts become connected.

What other ways are you using it? Let's compare notes.
