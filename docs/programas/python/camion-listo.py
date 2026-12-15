from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

x, y, angulo = robot.donde()
if x < 80:
    destino = 185       # tarro de vidrio
elif x < 150:
    destino = 255       # manzana: orgánico
elif x < 220:
    destino = 45        # lata: envases
else:
    destino = 115       # periódico: papel
robot.ve_a(x, 100)
robot.ve_a(destino, 100)
robot.ve_a(destino, 42)
robot.nota(79, 300)
