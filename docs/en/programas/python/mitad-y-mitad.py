from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

while True:
    x, y, angle = robot.where()
    if x < 150:
        robot.screen(BLUE)
        robot.text("SEA")
    else:
        robot.screen(GREEN)
        robot.text("HILL")
