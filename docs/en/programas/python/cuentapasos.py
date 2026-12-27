from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

points = 0
while True:
    input("Enter to add a point")
    points = points + 1
    robot.screen(PURPLE)
    robot.text(points, 70, size=13)
    if points % 10 == 0:
        robot.note(84, 250)
