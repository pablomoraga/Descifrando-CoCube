from cocube_taller import *

robot = Robot("QCQ")        # les lletres del teu robot

tx, ty = random.randint(30, 270), random.randint(40, 170)
lluny = 999
while lluny > 15:
    x, y, angle = robot.on()
    lluny = abs(x - tx) + abs(y - ty)
    robot.pantalla(VERMELL if lluny < 50 else TARONJA if lluny < 120 else BLAU)
    robot.nota(72, 50)
    robot.espera(lluny / 200)
robot.imatge("heart")
robot.nota(84, 400)
