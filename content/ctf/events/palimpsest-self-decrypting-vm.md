---
title: "Running a Self-Decrypting VM Backwards: Palimpsest (Reverse Engineering CTF Writeup)"
slug: "palimpsest-self-decrypting-vm"
type: "ctf-challenge"
status: "published"
summary: "Reverse engineering a self-decrypting VM: disassembly, hash-chained instruction decryption and invertible operations recover the input by running the VM backwards, not brute force."
description: "A technical walkthrough of a self-decrypting virtual machine challenge, recovering the original input by reversing its hash-chained instruction decryption and invertible VM operations."
primaryCategory: "reverse-engineering"
category: "reverse-engineering"
tags:
  - "reverse engineering"
  - "linux"
  - "x86-64"
  - "virtual machine"
  - "cryptography"
  - "CTF"
topics:
  - "reverse-engineering"
  - "cryptography"
publishedAt: "2026-12-12"
updatedAt: null
author: "Michealdk"
provenance: "ctf"
evidenceLevel: "observed"
platform: "CTF"
event: "palimpsest"
solveStatus: "solved"
readingTime: 5
originalPublication: "Medium"
originalPublicationUrl: "https://medium.com/@michealdk26/running-a-self-decrypting-vm-backwards-palimpsest-reverse-engineering-ctf-writeup-221e596b6a13"
externalArticleOnly: true
visibility: "public"
investigationType: "ctf"
---

## Overview

This write-up covers the reverse engineering of a self-decrypting virtual machine. By studying the binary's disassembly, tracing its hash-chained instruction decryption and using the invertibility of its VM operations, the original input was recovered by executing the machine backwards rather than brute forcing it.

## Read the full write-up

[Read the Palimpsest write-up on Medium](https://medium.com/@michealdk26/running-a-self-decrypting-vm-backwards-palimpsest-reverse-engineering-ctf-writeup-221e596b6a13).
