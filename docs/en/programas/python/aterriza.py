from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

robot.command("CoCube rotate to target", 146, 140, 30)
input("Enter to take off")
robot.wheels(45, 45)
input("Enter to land!")
robot.stop()
x, y, angle = robot.where()
points = max(0, 100 - 2 * (abs(x - 146) + abs(y - 140)))
robot.screen(BLACK)
robot.text(points, size=12)
