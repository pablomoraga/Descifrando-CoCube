from cocube_taller import *

robot = Robot("QCQ")        # les lletres del teu robot

for ronda in range(random.randint(4, 8)):
    robot.imatge("asleep")
    ritme = random.randint(150, 500) / 1000
    for nota in range(random.randint(3, 8)):
        robot.nota(72, 100)
        robot.espera(ritme)
    robot.dreta(1400, 40)
    robot.imatge("angry")
    robot.nota(48, 400)
    robot.espera(3)
    robot.esquerra(1400, 40)
robot.imatge("happy")
