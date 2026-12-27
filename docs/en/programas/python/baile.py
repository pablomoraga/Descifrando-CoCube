from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

for rep in range(2):            # chorus
    robot.left(300, 40)
    robot.note(67, 100)
    robot.right(300, 40)
    robot.note(71, 100)
    robot.forward(300)
    robot.backward(300)
robot.left(1200, 45)      # ending
robot.note(79, 300)
