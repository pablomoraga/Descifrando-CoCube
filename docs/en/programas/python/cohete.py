from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

for count in range(5, 0, -1):
    robot.screen(BLACK)
    robot.text(count, size=12, color=YELLOW)
    robot.note(60, 150)
    robot.wait(0.6)
robot.screen(ORANGE)
for i in range(12):
    robot.note(60 + i * 2, 60)
