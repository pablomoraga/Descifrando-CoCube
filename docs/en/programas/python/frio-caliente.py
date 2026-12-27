from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

tx, ty = random.randint(30, 270), random.randint(40, 170)
far = 999
while far > 15:
    x, y, angle = robot.where()
    far = abs(x - tx) + abs(y - ty)
    robot.screen(RED if far < 50 else ORANGE if far < 120 else BLUE)
    robot.note(72, 50)
    robot.wait(far / 200)
robot.image("heart")
robot.note(84, 400)
