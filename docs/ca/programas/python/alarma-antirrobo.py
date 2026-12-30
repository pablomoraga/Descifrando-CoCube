from cocube_taller import *

robot = Robot("QCQ")        # les lletres del teu robot

while True:
    if robot.al_tapet():
        robot.imatge("asleep")
        robot.espera(0.4)
    else:
        robot.imatge("angry")
        robot.nota(88, 120)
        robot.nota(76, 120)
