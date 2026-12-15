from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

for ronda in range(random.randint(4, 8)):
    robot.imagen("asleep")
    ritmo = random.randint(150, 500) / 1000
    for nota in range(random.randint(3, 8)):
        robot.nota(72, 100)
        robot.espera(ritmo)
    robot.derecha(1400, 40)
    robot.imagen("angry")
    robot.nota(48, 400)
    robot.espera(3)
    robot.izquierda(1400, 40)
robot.imagen("happy")
