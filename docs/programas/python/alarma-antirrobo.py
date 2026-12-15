from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

while True:
    if robot.en_tapete():
        robot.imagen("asleep")
        robot.espera(0.4)
    else:
        robot.imagen("angry")
        robot.nota(88, 120)
        robot.nota(76, 120)
