from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

while True:
    if robot.on_mat():
        robot.face(180, 25)
    robot.wait(0.2)
