from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

while True:
    if robot.en_tapete():
        robot.orden("CoCube rotate to target", 150, 100, 25)
    robot.espera(0.2)
