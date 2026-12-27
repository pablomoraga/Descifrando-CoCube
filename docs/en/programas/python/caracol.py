from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

inner = 5
for lap in range(14):
    robot.wheels(inner, 45)
    robot.wait(0.5)
    inner = inner + 2
robot.stop()
