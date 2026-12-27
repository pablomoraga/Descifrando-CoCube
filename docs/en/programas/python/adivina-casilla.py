from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

while True:
    input("Which X and which Y do you think they are? Enter to see ")
    x, y, angle = robot.where()
    robot.screen(BLACK)
    robot.text(f"X {x}", 50, YELLOW, 7)
    robot.text(f"Y {y}", 140, GREEN, 7)
