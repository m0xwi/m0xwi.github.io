---
title: Three-antenna gain method
description: Absolute gain without a calibrated reference antenna.
---
Measure three antennas in pairs at the same distance and frequency, all aligned on boresight. Three measurements give three equations, so all three gains can be solved.

## Link equation

For each pair, with everything in dB:

$$ S_{21} = G_t + G_r - \text{FSPL} - L_c $$

where $$L_c$$ is the cable loss from a thru measurement, and

$$ \text{FSPL} = 20 \log_{10} \frac{4 \pi R}{\lambda} $$

## Solving for the gains

Write $$P = \text{FSPL} + L_c$$, and $$S_{12}$$ for the transmission between antennas 1 and 2, and so on:

$$ G_1 = \tfrac{1}{2} ( S_{12} + S_{13} - S_{23} + P ) $$

$$ G_2 = \tfrac{1}{2} ( S_{12} + S_{23} - S_{13} + P ) $$

$$ G_3 = \tfrac{1}{2} ( S_{13} + S_{23} - S_{12} + P ) $$

Quick check: $$G_1 + G_2$$ must equal $$S_{12} + P$$.

## Before trusting the numbers

- Stay in the far field: $$R > 2D^2/\lambda$$, where $$D$$ is the largest antenna dimension.
- Align mechanically first, then peak the received power with small azimuth and elevation changes.
- Match polarisation, and watch for reflections from the floor and nearby objects.
