from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

while True:
    if robot.on_mat():
        robot.image("asleep")
        robot.wait(0.4)
    else:
        robot.image("angry")
        robot.note(88, 120)
        robot.note(76, 120)
