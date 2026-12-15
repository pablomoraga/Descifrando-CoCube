from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

# Cambia los puntos intermedios hasta encontrar un camino seguro
camino = [(60, 50), (150, 58), (250, 62)]
for x, y in camino:
    robot.ve_a(x, y)
robot.imagen("happy")
robot.nota(84, 400)
