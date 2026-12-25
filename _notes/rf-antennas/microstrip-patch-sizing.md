---
title: Microstrip patch sizing
description: First-pass dimensions from the transmission-line model.
---
The transmission-line model treats a rectangular patch as two radiating slots separated by a low-impedance line of length $$L$$. It gives a starting point to optimise in a full-wave solver.

## Effective permittivity

The fields fringe into the air, so the patch sees a value a little below $$\varepsilon_r$$. For $$W/h > 1$$:

$$ \varepsilon_\text{eff} = \frac{\varepsilon_r + 1}{2} + \frac{\varepsilon_r - 1}{2} \left( 1 + 12\frac{h}{W} \right)^{-1/2} $$

## Fringing extension

$$ \frac{\Delta L}{h} = 0.412 \, \frac{(\varepsilon_\text{eff} + 0.3)(W/h + 0.264)}{(\varepsilon_\text{eff} - 0.258)(W/h + 0.8)} $$

## Resonant length

$$ L = \frac{c}{2 f_r \sqrt{\varepsilon_\text{eff}}} - 2\Delta L $$

## In Python

```python
from math import sqrt

def patch_length(f, er, h, w):
    """Resonant patch length in metres. All inputs in SI units."""
    e = (er + 1) / 2 + (er - 1) / 2 / sqrt(1 + 12 * h / w)
    dl = 0.412 * h * (e + 0.3) / (e - 0.258)
    dl *= (w / h + 0.264) / (w / h + 0.8)
    return 299_792_458 / (2 * f * sqrt(e)) - 2 * dl

print(patch_length(2.2e9, 4.3, 1.6e-3, 73.84e-3) * 1e3)  # 32.1 mm
```
