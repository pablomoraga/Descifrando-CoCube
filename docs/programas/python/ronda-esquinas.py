from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

esquinas = [(40, 40, 60), (260, 40, 64), (260, 160, 67), (40, 160, 72)]
for x, y, nota in esquinas:
    robot.ve_a(x, y, 45)
    robot.nota(nota, 200)
