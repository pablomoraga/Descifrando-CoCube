from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

orbit = [(146, 95), (178, 108), (191, 140), (178, 172), (146, 185), (114, 172), (101, 140), (114, 108)]
for lap in range(2):
    for x, y in orbit:
        robot.go_to(x, y, 35)
        robot.note(72, 60)
