---
title: Why my patch array came back 117 MHz low
description: I simulated a 2×2 patch array at 2.27 GHz and measured it at 2.153 GHz. The laminate's dielectric constant explains the gap.
---
I designed a 2×2 microstrip patch array for S-band satellite reception, had it made on FR4, and put it on a vector network analyser. The simulation resonated at 2.27 GHz. The board resonated at 2.153 GHz.

![The fabricated 2×2 patch array]({{ "/images/Manufactured%20Microstrip%20Patch%20Antenna%20Array.jpg" | relative_url }})

## The design

Each patch is 31 × 62 mm on 1.6 mm FR4, designed to present about 100 Ω at its edge so that it needs no inset or quarter-wave match. Pairs of patches combine at T-junctions, and linear tapers bring the impedance back up between stages to finish at 50 Ω.

| | Simulated | Measured |
|---|---|---|
| Resonant frequency | 2.27 GHz | 2.153 GHz |
| −10 dB bandwidth | 140 MHz | 132 MHz |

## Finding the 117 MHz

The bandwidth agreed well, so the feed network was doing its job. Only the frequency had moved. For fixed patch dimensions,

$$ f_r \propto \frac{1}{\sqrt{\varepsilon_r}} $$

so the dielectric constant can be worked back from the shift:

$$ \varepsilon_{r,\text{actual}} \approx 4.3 \left( \frac{2.27}{2.153} \right)^2 \approx 4.8 $$

I had simulated with 4.3. Running CST again with 4.8 brought the simulation much closer to the measurement.

## What I would change

FR4 is a glass and resin composite, and its dielectric constant depends on the resin content, the weave and the frequency. Next time I would measure the substrate before simulating, or use a controlled laminate such as Rogers RO4003C.

The full design is in the [paper]({{ "/files/AntennaProjectPaper.pdf" | relative_url }}).
