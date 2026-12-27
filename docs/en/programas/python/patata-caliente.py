from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

pause = 0.5
for tick in range(random.randint(15, 40)):
    robot.note(80, 40)
    robot.wait(pause)
    pause = max(0.1, pause - 0.015)
robot.screen(RED)
robot.text("PUM", size=11)
robot.note(36, 800)
