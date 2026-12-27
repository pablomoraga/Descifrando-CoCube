from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

while True:
    if robot.on_mat():
        robot.command("CoCube rotate to target", 150, 100, 25)
    robot.wait(0.2)
