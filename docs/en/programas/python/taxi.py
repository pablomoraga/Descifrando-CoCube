from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

for trip in range(5):
    x = random.randint(30, 270)
    y = random.randint(30, 170)
    robot.go_to(x, y, 45)
    robot.note(65, 120)
