from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

for rep in range(8):
    die = random.randint(1, 6)
    robot.screen(BLACK)
    robot.text(die, 48, size=14)
robot.screen(RED)
robot.text(die, 48, size=14)
