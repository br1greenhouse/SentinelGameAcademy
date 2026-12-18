# AOO Farm Attack: automate repeated farm raids in Age of Z Origins

> Unofficial community tool, free and open source. Not made, endorsed or supported by the game's developers or publisher. Automating a game may violate its Terms of Service and can lead to warnings or a ban: use it at your own risk, only on your own accounts.

**Download:** [latest release](https://github.com/br1greenhouse/aoo-farm-attack/releases/latest) · **Source and full manual:** [github.com/br1greenhouse/aoo-farm-attack](https://github.com/br1greenhouse/aoo-farm-attack)

## What it is

AOO Farm Attack is a small Windows script that repeats, for you, the most boring loop in *Age of Z Origins*: sending your armies to raid one fixed city, again and again. You plug an Android phone into a Windows PC over USB, and the script taps the game's buttons through `adb`, the standard Android debugging tool.

It needs nothing to install: PowerShell is built into Windows 10/11, and the script downloads `adb` from Google by itself if it is missing. No Python, no root, no game mods.

## The problem it solves

In Age of Z Origins you can attack other players' cities and loot the resources they have not protected (food, oil, iron, rare earth). A very common tactic is the **farm**: a second, low-level account of your own (or of a friend or an alliance mate) that gathers and stores resources, and that your main account then raids over and over to move the stock into the main city.

Each raid is the same sequence of taps:

1. tap the farm city on the world map;
2. wait for its menu;
3. press **Attack**;
4. on the troop screen, choose the troops and press **March**;
5. wait for the army to walk there, fight and come back, then do it all again.

With several armies out this means tapping every few seconds, for an hour or more. That is exactly what the script automates.

## What it does, step by step

- Taps the target city and **waits until its menu has really opened** before pressing Attack, so a slow menu never causes a tap on a neighbouring building.
- On every troop screen it **unticks the three hero cards** (they carry no loot and lose energy when used again and again), checks the result on a screenshot, and only then presses March. If it cannot untick them, it does not march and stops.
- Uses **1 to 5 armies** in turn: it computes the interval from the march time you give it and launches a new march as soon as troops are free. It lengthens the interval when no troops are available and shortens it after a run of successful launches.
- **Keeps everything awake**: it sends an invisible Shift key press at random intervals so the phone screen and the game's own screensaver do not start, and it asks Windows not to sleep or lock while it runs.
- **Varies taps and pauses** slightly each time, as a human would.
- **Checks itself**: before every tap it verifies the game is in the foreground, and after every attack it checks the screen. On anything unexpected (a pop-up, another page) it goes back and **stops** instead of tapping blindly.
- Writes everything to a log file.

## What it does not do

- It does **not** read the city's resources, so it cannot know when the farm is empty. Check now and then with Scout in the game. Resources protected by the target's warehouse cannot be looted by anyone.
- It does not move the map, heal troops, gather resources, join events or play the game in any other way. It only attacks the one city you prepared.
- It does not touch the game's files, memory or network traffic: it works only through screenshots and taps on the screen.
- Windows PC and Android phone only (no macOS, Linux or iPhone).

## Safety built in

- The **first run is a single attack** that you watch from start to finish.
- Before starting it shows two screenshots with a **red circle** (where it will tap the city) and a **green circle** (where it will tap Attack). You confirm each one with `Y`; any other key cancels.
- A disclaimer and safety rules are shown at every start.
- You can stop it any time: press **Q** in its window, create a file named `STOP.txt` next to the script, or unplug the cable.

## What you need

| You need | Details |
|---|---|
| Windows PC | Windows 10 or 11, PowerShell 5.1 (already included) |
| Android phone | Age of Z Origins installed and logged in; tuned on a 1080x2340 screen, other sizes work with a short guided calibration or small offsets in `config.txt` |
| USB debugging | Enabled in the phone's Developer options |
| Data USB cable | Charge-only cables do not work |
| Prepared map | The farm city centred on the map (use the X, Y coordinate bar), march time read from the troop screen |

## Quick start

1. Turn on **USB debugging** on the phone and plug it in.
2. In the game, open the world map, go to the farm's X, Y so the city is centred, tap it > Attack, read the march time, then press Back (do **not** press March).
3. Double-click `Start-AOO-Farm-Attack.bat`, press `Y` to accept the risks, answer the few questions (**use 1 attack the first time**) and confirm the two check screenshots.

## Two phones, two accounts

With two phones plugged in you can run two windows at once, one per phone, using the `-Serial <phone serial number>` option. This is how the script has been used with a main account and a farm on separate devices.

## Tips

- Turn on **Do Not Disturb** before a long run: a call or pop-up between two checks can still receive a stray tap.
- Do not move, drag or zoom the map while the script runs, and do not use the phone.
- Stay close during the first minutes, then check the phone from time to time.

## Staying safe while you farm

The tool is about attacking, but the other side matters too: a raided player usually finds out hours later. If you play Age of Z Origins or other strategy games seriously, [Sentinel Notification Radar](../sentinel.html) listens to your game notifications and sounds a real alarm when you are attacked, even with the phone on silent.
