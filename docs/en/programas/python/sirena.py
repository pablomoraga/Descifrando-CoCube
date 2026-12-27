from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

for rep in range(3):
    for note in range(60, 84, 2):      # up
        robot.note(note, 40)
    for note in range(84, 60, -2):     # down
        robot.note(note, 40)
