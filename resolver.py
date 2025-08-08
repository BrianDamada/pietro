import re

html = '''
    <label><input type="checkbox" name="Doces" value="Doce1">Doce1</label>
    <label><input type="checkbox" name="Doces" value="Doce2">Doce2</label>
    <label><input type="checkbox" name="Doces" value="Doce3">Doce3</label>
    <label><input type="checkbox" name="Doces" value="Doce4">Doce4</label>
    <label><input type="checkbox" name="Doces" value="Doce5">Doce5</label>
    <label><input type="checkbox" name="Doces" value="Doce6">Doce6</label>
    <label><input type="checkbox" name="Doces" value="Doce7">Doce7</label>
    <label><input type="checkbox" name="Doces" value="Doce8">Doce8</label>
    <label><input type="checkbox" name="Doces" value="Doce9">Doce9</label>
    <label><input type="checkbox" name="Doces" value="Doce10">Doce10</label>
    <label><input type="checkbox" name="Doces" value="Doce11">Doce11</label>
    <label><input type="checkbox" name="Doces" value="Doce12">Doce13</label>
    <label><input type="checkbox" name="Doces" value="Doce14">Doce14</label>
    <label><input type="checkbox" name="Doces" value="Doce15">Doce15</label>
    <label><input type="checkbox" name="Doces" value="Doce16">Doce16</label>
'''

resultado = [texto.strip() for texto in re.findall(r'>([^<>]+)<', html)]
resultadoTratado = list(filter(lambda x: x, resultado))

print(resultadoTratado)
