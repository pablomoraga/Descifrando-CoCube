from cocube_taller import *

robot = Robot("QCQ")        # les lletres del teu robot

while True:
    if robot.al_tapet():
        robot.ordre("CoCube rotate to target", 150, 100, 25)
    robot.espera(0.2)
