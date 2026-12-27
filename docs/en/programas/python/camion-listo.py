from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

x, y, angle = robot.where()
if x < 80:
    target = 185       # glass jar
elif x < 150:
    target = 255       # apple: organic
elif x < 220:
    target = 45        # can: packaging
else:
    target = 115       # newspaper: paper
robot.go_to(x, 100)
robot.go_to(target, 100)
robot.go_to(target, 42)
robot.note(79, 300)
