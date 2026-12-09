# PyTorch Day China 2026

A coding agent can send the same long prompt prefix back to a model every time it runs a tool. For the team serving that model, the question is where to keep the work already done on that prefix and how to get the next request to it. PyTorch Day China puts the vLLM and SGLang talks back to back, making it easy to compare how the two projects approach the same workload.

## Saturday in Beijing

| Beijing (UTC+8), Sat 12 Dec | India (IST) | Selected sessions |
| --- | --- | --- |
| 08:00 | 05:30 | Badge pickup opens |
| 09:30 | 07:00 | Mark Collier opens the conference |
| 10:20 | 07:50 | Zachary Xi and Jiangyun Zhu on vLLM |
| 10:40 | 08:10 | Yunkuo Chen on serving agents with SGLang |
| 11:10 | 08:40 | Di Tian on sharing inference cache across a rack |
| 15:00 | 12:30 | Ruiyang Ma on serving Xiaohongshu’s Dots models |
| 16:40 | 14:10 | Hongbin Zhang and Yixuan Chen on PyTorch for RISC-V |

## What to watch

**vLLM and SGLang.** Xi and Zhu will explain which pieces of the vLLM model runner are moving onto the GPU, including parts of how it groups requests and selects the next token. Chen takes up a different part of the latency problem: keeping the model’s intermediate attention data, known as the KV cache, available across serving instances. That gives a later request a way to reuse work on the same prefix rather than processing it again.

**Caching in production.** Xiaohongshu’s Ruiyang Ma brings a case study from Dots. Routing a request to a worker that already has part of the conversation cached can save time, but that worker may already be busy. The talk looks at how the team weighs the cost of moving cached data against the cost of waiting for an occupied worker.

## Tickets and recordings

The main programme is at the Alibaba Beijing Chaoyang Science and Technology Park. Attendees need paid registration and a visitor SMS for entry; the [venue guide](https://www.lfopensource.cn/pytorch-day-china/attend/venue-travel/) gives the directions from Gate B8. The two morning inference talks are in Chinese with English slides. The organisers plan to post the recordings on the [PyTorch Conference YouTube channel](https://www.youtube.com/@PyTorch/playlists) within two weeks.

[Official programme and ticket link](https://www.lfopensource.cn/pytorch-day-china/program/schedule/?id=1382825)
