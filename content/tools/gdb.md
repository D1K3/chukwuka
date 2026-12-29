---
title: "GDB"
slug: "gdb"
type: "tool"
status: "published"
summary: "The GNU debugger for examining native programs, registers, memory, breakpoints and runtime control flow."
tags: ["debugger", "native-code", "dynamic-analysis", "breakpoints"]
topics: ["reverse-engineering"]
difficulty: "advanced"
publishedAt: "2026-12-10"
updatedAt: "2026-12-10"
author: "Chukwuka"
provenance: "open-source"
category: "Reverse Engineering"
toolStatus: "active"
language: "C"
repository: "https://sourceware.org/git/gitweb.cgi?p=binutils-gdb.git"
license: "GPL-3.0"
safetyNotes: "Debug only binaries and processes covered by an explicit lab or assessment scope."
visibility: "public"
technologies: ["Native Debugging", "Registers", "Breakpoints", "Linux"]
references:
  - title: "GDB documentation"
    url: "https://sourceware.org/gdb/documentation/"
    source: "GNU Project"
---

## Purpose

GDB is a debugger for native programs, allowing controlled execution, breakpoints, register and memory inspection and call-stack analysis.

## Practical applications

- Stepping through program execution.
- Examining register and memory state at an instruction.
- Investigating crashes in controlled lab binaries.
- Tracing function calls and control flow.
- Validating hypotheses generated from static analysis.

## How it fits into security research

GDB connects static observations with runtime behaviour. It is valuable for confirming where a function receives input or when a particular state change occurs.

## Example workflow

In a local lab, compile a small test program with debug symbols, start it under GDB, set a breakpoint on a local function and inspect the call arguments and register state.

## Limitations

Optimisation, stripped binaries, address-layout changes and anti-debug behaviour can complicate analysis. Runtime state does not by itself prove that a bug is exploitable.

## Official documentation

The official [GDB documentation](https://sourceware.org/gdb/documentation/) covers commands and interfaces.

**Experience:** USED
