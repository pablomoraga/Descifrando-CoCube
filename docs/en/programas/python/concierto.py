from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

# Python sends the commands one at a time.
# To dance at the same time, leave the wheels running and play on top.
for lap in range(4):
    robot.wheels(-35, 35)
    robot.note(60, 200)
    robot.wheels(35, -35)
    robot.note(67, 200)
robot.stop()
