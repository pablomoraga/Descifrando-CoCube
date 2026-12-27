from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

while True:
    robot.screen(RED)
    robot.wait(3)
    robot.screen(GREEN)
    robot.wait(3)
    robot.screen(YELLOW)
    robot.wait(1)
