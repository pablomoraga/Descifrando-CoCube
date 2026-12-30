from cocube_taller import *

robot = Robot("QCQ")        # les lletres del teu robot

interior = 5
for volta in range(14):
    robot.rodes(interior, 45)
    robot.espera(0.5)
    interior = interior + 2
robot.frena()
