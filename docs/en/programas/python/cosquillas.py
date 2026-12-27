from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

input("Press Enter to tickle it")
robot.image("happy")
for rep in range(4):
    robot.note(84, 80)
    robot.note(79, 80)
robot.image("yes")
