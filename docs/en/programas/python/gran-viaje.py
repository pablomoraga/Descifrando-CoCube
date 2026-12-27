from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

planets = {"MERCURY": (66, 55), "VENUS": (88, 132), "EARTH": (118, 66), "MARS": (146, 140),
            "JUPITER": (182, 68), "SATURN": (214, 140), "URANUS": (249, 58), "NEPTUNE": (276, 136)}

note = 84
for name, (x, y) in planets.items():
    robot.go_to(x, y, 45)
    robot.screen(BLACK)
    robot.text(name, size=4)
    note = note - 5
    robot.note(note, 400)
