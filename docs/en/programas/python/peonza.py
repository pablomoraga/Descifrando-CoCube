from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

speed = 10
for rep in range(8):
    robot.left(400, speed)
    speed = speed + 5
robot.image("confused")
