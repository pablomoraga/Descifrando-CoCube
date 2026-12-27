from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

waste = {"JAR": 185, "APPLE": 255, "CAN": 45, "NEWSPAPER": 115}
points = 0
for round in range(5):
    name = random.choice(list(waste))
    robot.screen(BLUE)
    robot.text(name, size=4)
    robot.wait(6)
    x, y, angle = robot.where()
    if abs(x - waste[name]) < 32 and y < 75:
        points = points + 1
        robot.note(84, 300)
    else:
        robot.note(45, 400)
robot.screen(GREEN)
robot.text(points, size=14)
