from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

tx, ty = random.randint(30, 270), random.randint(40, 170)
lejos = 999
while lejos > 15:
    x, y, angulo = robot.donde()
    lejos = abs(x - tx) + abs(y - ty)
    robot.pantalla(ROJO if lejos < 50 else NARANJA if lejos < 120 else AZUL)
    robot.nota(72, 50)
    robot.espera(lejos / 200)
robot.imagen("heart")
robot.nota(84, 400)
