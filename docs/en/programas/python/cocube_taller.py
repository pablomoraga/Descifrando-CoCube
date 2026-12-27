"""cocube_taller: simple commands in English to drive CoCube with Python from the computer.

It uses the «cocube» library (pip install cocube). First load the server program onto the
robot: the instructions are on the «Descifrando CoCube» website, section Meet CoCube.

    from cocube_taller import *
    robot = Robot("QCQ")        # the three letters your robot shows when it starts
    robot.image("happy")
    robot.forward(1000)
"""
import random
import time
from cocube import CoCube

RED, GREEN, BLUE, YELLOW = 0xE62828, 0x28BE50, 0x286EF0, 0xFFD228
ORANGE, PURPLE, WHITE, BLACK = 0xFF8C1E, 0x9646DC, 0xFFFFFF, 0x000000


class Robot(CoCube):
    def __init__(self, letters, wait=8):
        super().__init__()
        for name in self.discover(wait):
            if name and name.endswith(letters):
                self.connect(name, wait)
                return
        raise SystemExit("I can't find robot %s. Is it on and not connected to MicroBlocks?" % letters)

    def command(self, block, *data, time_limit=60):
        """Runs a robot block and waits until it finishes."""
        return self.request(block, list(data), callType="blocking_call", timeout=time_limit)

    # --- wheels
    def forward(self, ms, speed=40): self.command("CoCube move for millisecs", "forward", speed, ms)
    def backward(self, ms, speed=40): self.command("CoCube move for millisecs", "backward", speed, ms)
    def left(self, ms, speed=30): self.command("CoCube rotate for millisecs", "left", speed, ms)
    def right(self, ms, speed=30): self.command("CoCube rotate for millisecs", "right", speed, ms)
    def wheels(self, left, right): self.command("CoCube set wheel", left, right)
    def stop(self): self.command("CoCube wheels break")

    # --- on the mat
    def steps(self, how_many, speed=40): self.command("CoCube move by step", "forward", speed, how_many)
    def turn(self, degrees, speed=30):
        """Positive degrees turn left; negative degrees turn right."""
        self.command("CoCube rotate by degree", "left" if degrees > 0 else "right", speed, abs(degrees))
    def face(self, angle, speed=30): self.command("CoCube rotate to angle", angle, speed)
    def go_to(self, x, y, speed=40): self.command("CoCube move to target", x, y, speed)
    def where(self):
        """Returns x, y, angle."""
        return self.position_x, self.position_y, self.position_direction
    def on_mat(self): return str(self.command("CoCube On The Mat")).strip().lower() == "true"

    # --- screen and sound
    def image(self, name):
        """heart, happy, sad, angry, asleep, surprised, yes, no..."""
        self.command("led_displayImage", name)
    def screen(self, color): self.command("[tft:rect]", 0, 0, 240, 240, color)
    def text(self, t, y=100, color=WHITE, size=5):
        """Writes centred text. No accents or commas."""
        t = str(t)
        self.command("[tft:text]", t, max(0, 120 - len(t) * 3 * size), y, color, size, 0)
    def clear(self): self.command("[tft:clear]")
    def note(self, midi, ms=300): self.command("playMIDIKey", midi, ms)
    def wait(self, seconds): time.sleep(seconds)
