from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

tx, ty = random.randint(30, 270), random.randint(40, 170)
for digs in range(6, 0, -1):
    input(f"You have {digs} digs left. Place the robot and press Enter")
    x, y, angle = robot.where()
    far = abs(x - tx) + abs(y - ty)
    if far < 25:
        robot.image("heart")
        break
    robot.screen(ORANGE)
    robot.text(far, 60, BLACK, 10)
else:
    robot.image("sad")
