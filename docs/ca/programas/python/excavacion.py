from cocube_taller import *

robot = Robot("QCQ")        # les lletres del teu robot

tx, ty = random.randint(30, 270), random.randint(40, 170)
for pales in range(6, 0, -1):
    input(f"Et queden {pales} pales. Col·loca el robot i prem Retorn")
    x, y, angle = robot.on()
    lluny = abs(x - tx) + abs(y - ty)
    if lluny < 25:
        robot.imatge("heart")
        break
    robot.pantalla(TARONJA)
    robot.text(lluny, 60, NEGRE, 10)
else:
    robot.imatge("sad")
