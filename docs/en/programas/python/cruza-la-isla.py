from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

# Change the waypoints until you find a safe path
path = [(60, 50), (150, 58), (250, 62)]
for x, y in path:
    robot.go_to(x, y)
robot.image("happy")
robot.note(84, 400)
